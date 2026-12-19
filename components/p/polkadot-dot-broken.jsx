import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-qygxciy.css';
import '../../css/b/bk4mul-jg.css';
import '../../css/u/u-m-3lbgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g-qygxciy"/><path class="bk4mul-jg"/><path class="u-m-3lbgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polkadot-dot-broken"} {...others} />);
}

export default Component;
