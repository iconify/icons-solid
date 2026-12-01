import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/flen3tbdj.css';
import '../../css/o/orw5edcdj.css';
import '../../css/y/yszxwfldb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="flen3tbdj"><path class="orw5edcdj"/><path class="yszxwfldb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"codex:leaf"} {...others} />);
}

export default Component;
