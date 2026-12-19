import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/znh48z-yr.css';
import '../../css/a/aw27jwzxs.css';
import '../../css/m/m1gakdb1g.css';
import '../../css/x/xcvi4518t.css';
import '../../css/q/qlwwt2jql.css';
import '../../css/s/sjhfgji6i.css';
import '../../css/o/o38gpkb_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="znh48z-yr"/><path class="aw27jwzxs"/><path class="m1gakdb1g"/><path class="xcvi4518t"/><path class="qlwwt2jql"/><path class="sjhfgji6i"/><path class="o38gpkb_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-pen-twotone"} {...others} />);
}

export default Component;
