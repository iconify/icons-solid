import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fvuwe6uxn.css';
import '../../css/p/pgd1hcbaz.css';
import '../../css/b/btzci4bpl.css';
import '../../css/a/aramx9bpf.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fvuwe6uxn"/><path class="pgd1hcbaz"/><path class="btzci4bpl"/><path class="aramx9bpf"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:swap-vertical-square"} {...others} />);
}

export default Component;
