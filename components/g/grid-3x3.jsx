import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/g/gmv8ylxus.css';
import '../../css/a/a23i0hbar.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/z/zvwj1nbbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="gmv8ylxus"/><path class="a23i0hbar"/><path class="k6aaedqcg"/><path class="zvwj1nbbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grid-3x3"} {...others} />);
}

export default Component;
