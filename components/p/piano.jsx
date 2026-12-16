import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/b6s3unvmj.css';
import '../../css/u/uvxfu6rvt.css';
import '../../css/v/v3f1sybek.css';
import '../../css/d/dhe_5mu0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="b6s3unvmj wm-shadow"/><path class="uvxfu6rvt wm-shadow"/><path class="v3f1sybek"/><path class="dhe_5mu0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:piano"} {...others} />);
}

export default Component;
