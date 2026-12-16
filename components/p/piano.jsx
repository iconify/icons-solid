import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n7hf31buy.css';
import '../../css/d/da0v6yu7c.css';
import '../../css/t/tks69_bkw.css';
import '../../css/x/x5gacrboz.css';
import '../../css/w/w9xvn6m0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="n7hf31buy"/><path class="da0v6yu7c"/><path class="tks69_bkw wm-shine"/><path class="wm-k x5gacrboz"/><path class="w9xvn6m0b wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:piano"} {...others} />);
}

export default Component;
