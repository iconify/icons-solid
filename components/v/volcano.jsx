import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uvf-wjb0k.css';
import '../../css/g/gnbp4obbu.css';
import '../../css/e/eqmvvmb0q.css';
import '../../css/s/s3r2phbaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="uvf-wjb0k wm-shadow"/><path class="gnbp4obbu"/><path class="eqmvvmb0q"/><path class="s3r2phbaf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:volcano"} {...others} />);
}

export default Component;
