import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bl7v0_btu.css';
import '../../css/z/zbyob2ocy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bl7v0_btu"/><rect class="zbyob2ocy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:laptop-minimal-x"} {...others} />);
}

export default Component;
