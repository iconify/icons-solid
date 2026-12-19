import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/brxz4pbyf.css';
import '../../css/m/m4k57zndv.css';
import '../../css/k/kfneeg5jl.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/v/vg66_q59m.css';
import '../../css/y/ypd3j1rcw.css';
import '../../css/i/ios6ftbjb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="brxz4pbyf"/><path class="m4k57zndv"/><path class="kfneeg5jl"/><g class="fj-6xh4wb"><path class="vg66_q59m"/><path class="ypd3j1rcw"/></g><path class="ios6ftbjb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove-twotone"} {...others} />);
}

export default Component;
