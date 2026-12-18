import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6ysfxbdj.css';
import '../../css/y/y9a6x7bbt.css';
import '../../css/z/z2aryzimf.css';
import '../../css/v/vzhxz05tk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="q6ysfxbdj"/><path class="y9a6x7bbt"/><path class="z2aryzimf"/><path class="vzhxz05tk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:podcast"} {...others} />);
}

export default Component;
