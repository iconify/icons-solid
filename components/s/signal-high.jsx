import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t6lc256ab.css';
import '../../css/f/f-63u-b0z.css';
import '../../css/d/dnlf31bpe.css';
import '../../css/i/i3vwuob4g.css';
import '../../css/g/ga2ucwdwh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t6lc256ab wm-shadow"/><path class="f-63u-b0z wm-k"/><path class="dnlf31bpe wm-k"/><path class="i3vwuob4g wm-k"/><path class="ga2ucwdwh wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:signal-high"} {...others} />);
}

export default Component;
