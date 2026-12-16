import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rlmvx-p4b.css';
import '../../css/z/zy__arqvw.css';
import '../../css/a/aao6y2sun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="rlmvx-p4b wm-shadow"/><path class="wm-shadow zy__arqvw"/><path class="aao6y2sun"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:spider-web"} {...others} />);
}

export default Component;
