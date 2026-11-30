import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gtsw2bcft.css';
import '../../css/q/qtj-xccdg.css';
import '../../css/m/m-emjzb3u.css';
import '../../css/u/u8jkq5bxd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gtsw2bcft"/><path class="qtj-xccdg"/><path class="m-emjzb3u"/><path class="u8jkq5bxd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:external-link-duotone"} {...others} />);
}

export default Component;
