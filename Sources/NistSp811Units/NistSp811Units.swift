import Foundation

public enum NistUnitError: Error {
    case unknownUnit(String)
    case dimensionalMismatch(String, String)
}

public struct UnitDefinition: Sendable {
    public let id: String
    public let category: String
    public let dimension: [Int]
    public let toSiScale: Double
    public let toSiOffset: Double
}

public enum NistSp811Units {
    public static let catalog: [String: UnitDefinition] = [
        "m": .init(id: "m", category: "length", dimension: [1,0,0,0,0,0,0], toSiScale: 1.0, toSiOffset: 0.0),
        "km": .init(id: "km", category: "length", dimension: [1,0,0,0,0,0,0], toSiScale: 1000.0, toSiOffset: 0.0),
        "ft": .init(id: "ft", category: "length", dimension: [1,0,0,0,0,0,0], toSiScale: 0.3048, toSiOffset: 0.0),
        "in": .init(id: "in", category: "length", dimension: [1,0,0,0,0,0,0], toSiScale: 0.0254, toSiOffset: 0.0),
        "mi": .init(id: "mi", category: "length", dimension: [1,0,0,0,0,0,0], toSiScale: 1609.344, toSiOffset: 0.0),
        "kg": .init(id: "kg", category: "mass", dimension: [0,1,0,0,0,0,0], toSiScale: 1.0, toSiOffset: 0.0),
        "lb": .init(id: "lb", category: "mass", dimension: [0,1,0,0,0,0,0], toSiScale: 0.45359237, toSiOffset: 0.0),
        "K": .init(id: "K", category: "temperature", dimension: [0,0,0,0,1,0,0], toSiScale: 1.0, toSiOffset: 0.0),
        "degC": .init(id: "degC", category: "temperature", dimension: [0,0,0,0,1,0,0], toSiScale: 1.0, toSiOffset: 273.15),
        "degF": .init(id: "degF", category: "temperature", dimension: [0,0,0,0,1,0,0], toSiScale: 5.0/9.0, toSiOffset: 459.67 * 5.0 / 9.0),
        "Pa": .init(id: "Pa", category: "pressure", dimension: [-1,1,-2,0,0,0,0], toSiScale: 1.0, toSiOffset: 0.0),
        "atm": .init(id: "atm", category: "pressure", dimension: [-1,1,-2,0,0,0,0], toSiScale: 101325.0, toSiOffset: 0.0),
        "psi": .init(id: "psi", category: "pressure", dimension: [-1,1,-2,0,0,0,0], toSiScale: 6894.757293168361, toSiOffset: 0.0),
    ]

    public static func convert(_ value: Double, from srcId: String, to dstId: String) throws -> Double {
        guard let src = catalog[srcId] else { throw NistUnitError.unknownUnit(srcId) }
        guard let dst = catalog[dstId] else { throw NistUnitError.unknownUnit(dstId) }
        guard src.dimension == dst.dimension else { throw NistUnitError.dimensionalMismatch(srcId, dstId) }
        if srcId == dstId { return value }
        let si = value * src.toSiScale + src.toSiOffset
        return (si - dst.toSiOffset) / dst.toSiScale
    }
}
