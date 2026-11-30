import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yht_00byp.css';
import '../../css/y/y-gir2b-k.css';
import '../../css/z/z64bq-7bi.css';
import '../../css/n/nj06kq9la.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="yht_00byp"/><path class="y-gir2b-k"/><path class="z64bq-7bi"/><path class="nj06kq9la"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:app-window-mac"} {...others} />);
}

export default Component;
