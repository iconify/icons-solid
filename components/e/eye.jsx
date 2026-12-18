import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rpyp4jbri.css';
import '../../css/l/lglinybxv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rpyp4jbri"/><path class="lglinybxv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:eye"} {...others} />);
}

export default Component;
