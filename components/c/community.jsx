import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c70vv4bjr.css';
import '../../css/c/cci1i5p8i.css';
import '../../css/x/xyut-wb-q.css';
import '../../css/d/dxbfq4boh.css';
import '../../css/f/fsg-06s7a.css';
import '../../css/d/datq8gb1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c70vv4bjr"/><path class="cci1i5p8i"/><circle class="xyut-wb-q"/><path class="dxbfq4boh"/><circle class="fsg-06s7a"/><path class="datq8gb1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:community"} {...others} />);
}

export default Component;
