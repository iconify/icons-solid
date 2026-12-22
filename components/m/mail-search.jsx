import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eam2pacvw.css';
import '../../css/f/fz50bqdnw.css';
import '../../css/s/sdv00dvxd.css';
import '../../css/r/r8n0kub7r.css';
import '../../css/r/r9u985f7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="eam2pacvw"/><path class="fz50bqdnw"/><path class="sdv00dvxd"/><path class="r8n0kub7r"/><path class="r9u985f7d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mail-search"} {...others} />);
}

export default Component;
