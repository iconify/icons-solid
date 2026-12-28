import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o3_36zbwy.css';
import '../../css/d/d6m1z6xup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o3_36zbwy"/><path class="d6m1z6xup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-arrow-down-right-enter"} {...others} />);
}

export default Component;
