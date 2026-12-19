import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_oov6bpr.css';
import '../../css/y/yaow4nr9r.css';
import '../../css/o/otx7yab-f.css';
import '../../css/h/h1d5fac5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l_oov6bpr"/><path class="yaow4nr9r"/><path class="otx7yab-f"/><path class="h1d5fac5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sagittarius-broken"} {...others} />);
}

export default Component;
