import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wj6e-unvw.css';
import '../../css/r/rxb38tbox.css';
import '../../css/n/nicinacgu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><rect class="wj6e-unvw"/><path class="rxb38tbox"/><rect class="nicinacgu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:mobile"} {...others} />);
}

export default Component;
