import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddvgu8bvv.css';
import '../../css/z/z6jm5-x6c.css';
import '../../css/d/d-el-88jm.css';
import '../../css/d/d1f6p8bfa.css';
import '../../css/a/abx0i-9tn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ddvgu8bvv"><path class="z6jm5-x6c"/><path class="d-el-88jm"/><path class="d1f6p8bfa"/><path class="abx0i-9tn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:zel-zel-broken"} {...others} />);
}

export default Component;
