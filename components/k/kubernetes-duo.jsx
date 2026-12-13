import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yzldofblm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ukvco0bxv.css';
import '../../css/w/w16eibb4g.css';
import '../../css/s/s8jr7wmid.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary yzldofblm"/><g class="dt0cm9dhy primary"><path class="ukvco0bxv"/><path class="w16eibb4g"/><path class="s8jr7wmid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:kubernetes-duo"} {...others} />);
}

export default Component;
