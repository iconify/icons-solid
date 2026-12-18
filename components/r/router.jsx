import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/y/ydo5nxbzr.css';
import '../../css/l/lhwkd9q1n.css';
import '../../css/g/gw-gnfl-p.css';
import '../../css/f/fldym7bzz.css';
import '../../css/d/d0gf3lska.css';
import '../../css/g/gn_7y-x1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="ydo5nxbzr"/><path class="lhwkd9q1n"/><path class="gw-gnfl-p"/><path class="fldym7bzz"/><path class="d0gf3lska"/><path class="gn_7y-x1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:router"} {...others} />);
}

export default Component;
