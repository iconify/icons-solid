import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f43wat58s.css';
import '../../css/v/vu1xx06sq.css';
import '../../css/r/r3af1abja.css';
import '../../css/s/s1eonwbju.css';
import '../../css/o/ozbl8eboz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f43wat58s"/><path class="vu1xx06sq"/><path class="r3af1abja"/><path class="s1eonwbju"/><path class="ozbl8eboz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:coffee"} {...others} />);
}

export default Component;
