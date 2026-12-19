import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nuw5eek0r.css';
import '../../css/f/f0o935g0e.css';
import '../../css/a/ae3ey-1rh.css';
import '../../css/o/or787n0db.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nuw5eek0r"/><path class="f0o935g0e"/><path class="ae3ey-1rh"/><path class="or787n0db"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-slash-twotone"} {...others} />);
}

export default Component;
