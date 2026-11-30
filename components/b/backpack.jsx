import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dy20v6bqb.css';
import '../../css/z/zl_frebdc.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/c/cw1s67bcz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dy20v6bqb"/><path class="zl_frebdc"/><path class="c48ahdn6d"/><path class="cw1s67bcz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:backpack"} {...others} />);
}

export default Component;
