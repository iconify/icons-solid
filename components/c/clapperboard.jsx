import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x6on2ibtv.css';
import '../../css/t/t4asqkb3f.css';
import '../../css/b/bvuzsdb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x6on2ibtv"/><path class="t4asqkb3f"/><path class="bvuzsdb7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clapperboard"} {...others} />);
}

export default Component;
