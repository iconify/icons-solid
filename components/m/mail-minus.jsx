import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y63dd6b4p.css';
import '../../css/l/lgsu7559a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y63dd6b4p"/><path class="lgsu7559a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:mail-minus"} {...others} />);
}

export default Component;
