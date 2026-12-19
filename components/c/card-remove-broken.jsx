import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/psr3medjp.css';
import '../../css/m/m4k57zndv.css';
import '../../css/x/xfabrccjz.css';
import '../../css/d/dvizdgbit.css';
import '../../css/b/ba2mbobth.css';
import '../../css/e/eu9eu6b7h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="psr3medjp"/><path class="m4k57zndv"/><path class="xfabrccjz"/><path class="dvizdgbit"/><path class="ba2mbobth"/><path class="eu9eu6b7h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove-broken"} {...others} />);
}

export default Component;
