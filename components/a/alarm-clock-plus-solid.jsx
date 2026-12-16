import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/u/u3h_mbbxq.css';
import '../../css/b/bwvqb54kv.css';
import '../../css/x/xwl99nmkv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="u3h_mbbxq"/><path class="bwvqb54kv wm-a"/><path class="wm-s xwl99nmkv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:alarm-clock-plus-solid"} {...others} />);
}

export default Component;
