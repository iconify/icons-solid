import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x59i0hb4h.css';
import '../../css/b/b60-_db-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x59i0hb4h"/><path class="b60-_db-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:cherry"} {...others} />);
}

export default Component;
