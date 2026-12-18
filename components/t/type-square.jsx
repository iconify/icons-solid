import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/w/w29yb5ztm.css';
import '../../css/y/y-x_u5bks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="w29yb5ztm"/><path class="y-x_u5bks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:type-square"} {...others} />);
}

export default Component;
