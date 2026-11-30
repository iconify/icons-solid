import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a2wi1yeee.css';
import '../../css/q/qb_w0xv9r.css';
import '../../css/s/su21-9reh.css';
import '../../css/l/ljeu7s9sz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a2wi1yeee"/><path class="qb_w0xv9r"/><path class="su21-9reh"/><path class="ljeu7s9sz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diagram-sankey"} {...others} />);
}

export default Component;
