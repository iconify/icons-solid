import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9iyilb9a.css';
import '../../css/w/wyypubb4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y9iyilb9a"/><path class="wyypubb4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-broken"} {...others} />);
}

export default Component;
