import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m248l5bnw.css';
import '../../css/y/yqbmw5gyy.css';
import '../../css/z/z-fqwdbvr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m248l5bnw"/><path class="yqbmw5gyy"/><path class="z-fqwdbvr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rss"} {...others} />);
}

export default Component;
