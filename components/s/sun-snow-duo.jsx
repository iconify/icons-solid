import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fhse08b2z.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bk6u9pjor.css';
import '../../css/s/susk6j2ea.css';
import '../../css/y/yq3hc66mn.css';
import '../../css/w/we91f1bzw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fhse08b2z secondary"/><g class="dt0cm9dhy primary"><path class="bk6u9pjor"/><path class="susk6j2ea"/><path class="yq3hc66mn"/><path class="we91f1bzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:sun-snow-duo"} {...others} />);
}

export default Component;
