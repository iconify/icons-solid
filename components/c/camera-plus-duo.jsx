import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a05hpsbmg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uin5ipbxu.css';
import '../../css/e/ea6uf6bbn.css';
import '../../css/a/aeuwsnb8d.css';
import '../../css/f/fivnmcbwi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a05hpsbmg secondary"/><g class="dt0cm9dhy primary"><path class="uin5ipbxu"/><path class="ea6uf6bbn"/><path class="aeuwsnb8d"/><path class="fivnmcbwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:camera-plus-duo"} {...others} />);
}

export default Component;
