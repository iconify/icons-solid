import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/acva4vb2g.css';
import '../../css/x/xr2q8qdlj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="acva4vb2g"/><path class="xr2q8qdlj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:mail"} {...others} />);
}

export default Component;
