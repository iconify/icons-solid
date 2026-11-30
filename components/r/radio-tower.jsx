import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y6hy7y-tk.css';
import '../../css/m/m2p9o93ag.css';
import '../../css/q/ql5jkt3kf.css';
import '../../css/o/o820o0occ.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="y6hy7y-tk"/><path transform="translate(-.664 -.664)scale(1.083)" class="m2p9o93ag"/><path transform="translate(-.664 -.664)scale(1.083)" class="ql5jkt3kf"/><path transform="translate(-.664 -.664)scale(1.083)" class="o820o0occ"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:radio-tower"} {...others} />);
}

export default Component;
