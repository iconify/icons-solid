import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lauh11bsv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/z9foj0s3t.css';
import '../../css/e/e9e0o-9st.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lauh11bsv"/><g class="n52mgrb1s"><path class="z9foj0s3t"/><path class="e9e0o-9st"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:leaf-twotone"} {...others} />);
}

export default Component;
