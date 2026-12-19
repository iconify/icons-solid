import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n01np82um.css';
import '../../css/z/z6ailpdzw.css';
import '../../css/k/k43qs0bca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n01np82um"/><path class="z6ailpdzw"/><path class="k43qs0bca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vuesax-broken"} {...others} />);
}

export default Component;
