import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m5vurebru.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xz--4oblu.css';
import '../../css/z/z6l4fsg8q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m5vurebru secondary"/><g class="dt0cm9dhy primary"><path class="xz--4oblu"/><path class="z6l4fsg8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:flutter-duo"} {...others} />);
}

export default Component;
