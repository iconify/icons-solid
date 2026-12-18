import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iutiehnit.css';
import '../../css/x/xfctsgb4i.css';
import '../../css/b/b0dxxcxea.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iutiehnit"/><path class="xfctsgb4i"/><path class="b0dxxcxea"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layer-three-solid"} {...others} />);
}

export default Component;
