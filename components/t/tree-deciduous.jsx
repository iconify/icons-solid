import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xmoxuabau.css';
import '../../css/o/o23szubuk.css';
import '../../css/m/mz51a9b6f.css';
import '../../css/j/jkbtpacfs.css';
import '../../css/s/sszh8o94f.css';
import '../../css/l/lrnmq404b.css';
import '../../css/w/w94c_9bpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xmoxuabau"/><path class="o23szubuk"/><path class="mz51a9b6f"/><path class="jkbtpacfs"/><path class="sszh8o94f"/><path class="lrnmq404b"/><path class="w94c_9bpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:tree-deciduous"} {...others} />);
}

export default Component;
