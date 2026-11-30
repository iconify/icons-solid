import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ynbjbz30f.css';
import '../../css/r/rw9gvcbmy.css';
import '../../css/z/zy-_e1rgw.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="ynbjbz30f"/><path class="rw9gvcbmy"/><path class="zy-_e1rgw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-icon-theme:safetensors"} {...others} />);
}

export default Component;
