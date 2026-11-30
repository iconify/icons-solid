import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/axlv2eivs.css';
import '../../css/y/yoy136bel.css';
import '../../css/g/g-2rkobme.css';
import '../../css/z/zpmbsqb2n.css';
import '../../css/e/eisa2cb9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="axlv2eivs"/><path class="yoy136bel"/><path class="g-2rkobme"/><path class="zpmbsqb2n"/><path class="eisa2cb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-vertical-justify-end-filled"} {...others} />);
}

export default Component;
