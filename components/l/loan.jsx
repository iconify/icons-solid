import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/f/fzpfdxbxc.css';
import '../../css/x/x8h3dgm6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="15.25" x2="8.75" y1="8.75" y2="15.25"/><circle class="fzpfdxbxc"/><circle class="x8h3dgm6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:loan"} {...others} />);
}

export default Component;
