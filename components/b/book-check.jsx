import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lc8jazb5d.css';
import '../../css/m/m3v0l2bon.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lc8jazb5d"/><path class="m3v0l2bon"/><path class="muj6r6b8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-check"} {...others} />);
}

export default Component;
