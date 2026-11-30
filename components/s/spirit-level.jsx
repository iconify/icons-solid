import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mpa8kmb3k.css';
import '../../css/w/whw0q-e8x.css';
import '../../css/v/v6gsgybls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mpa8kmb3k"/><path class="whw0q-e8x"/><path class="v6gsgybls"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:spirit-level"} {...others} />);
}

export default Component;
