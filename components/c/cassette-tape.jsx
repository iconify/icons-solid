import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qs30b4b9g.css';
import '../../css/v/vkgg09bpx.css';
import '../../css/e/euj49csjz.css';
import '../../css/r/rpkqq0bfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="qs30b4b9g"/><path class="vkgg09bpx wm-shine"/><path class="euj49csjz wm-k"/><path class="rpkqq0bfq wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cassette-tape"} {...others} />);
}

export default Component;
