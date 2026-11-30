import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u-n82pbvm.css';
import '../../css/a/a43iqco4w.css';
import '../../css/s/sxwjp0bal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u-n82pbvm"/><path class="a43iqco4w"/><path class="sxwjp0bal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hurricane"} {...others} />);
}

export default Component;
