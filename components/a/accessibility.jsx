import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/f/f9hi2cb2o.css';
import '../../css/i/impcstanx.css';
import '../../css/k/k7_fegb6h.css';
import '../../css/b/b7iqvhw2b.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="f9hi2cb2o"/><path class="impcstanx"/><path class="k7_fegb6h"/><path class="b7iqvhw2b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:accessibility"} {...others} />);
}

export default Component;
