import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r9c-uwbql.css';
import '../../css/l/lzy9d531y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r9c-uwbql"/><path class="lzy9d531y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:sandwich"} {...others} />);
}

export default Component;
