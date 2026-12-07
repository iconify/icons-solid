import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/flen3tbdj.css';
import '../../css/q/qpjmpve6o.css';
import '../../css/z/z4qo09xni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="flen3tbdj"><path class="qpjmpve6o"/><circle class="z4qo09xni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"codex:camera"} {...others} />);
}

export default Component;
