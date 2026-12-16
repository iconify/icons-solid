import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ijy-so90j.css';
import '../../css/b/bqeccxccv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ijy-so90j"/><path class="bqeccxccv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:abacus"} {...others} />);
}

export default Component;
