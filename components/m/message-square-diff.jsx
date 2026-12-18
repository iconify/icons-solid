import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fz2yndu4w.css';
import '../../css/o/ozd4_ms8u.css';
import '../../css/d/denvwfbqh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fz2yndu4w"/><path class="ozd4_ms8u"/><path class="denvwfbqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-square-diff"} {...others} />);
}

export default Component;
