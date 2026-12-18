import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k21u_ib_j.css';
import '../../css/j/jwh8nkbhn.css';
import '../../css/p/pfuvm_drw.css';
import '../../css/z/zov09bc8r.css';
import '../../css/p/p2cjmjbet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k21u_ib_j"/><path class="jwh8nkbhn"/><path class="pfuvm_drw"/><path class="zov09bc8r"/><path class="p2cjmjbet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:syringe"} {...others} />);
}

export default Component;
