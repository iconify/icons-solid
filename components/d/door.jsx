import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/qlx_w6buh.css';
import '../../css/a/a3wqafbuh.css';
import '../../css/o/opr6xcckh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="qlx_w6buh"/><path class="a3wqafbuh"/><path class="opr6xcckh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:door"} {...others} />);
}

export default Component;
