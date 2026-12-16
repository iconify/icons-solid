import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.dadybdglm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m27.672 34.292l.399-.621m-2.061 1.906l.177-.088");
}

.ug7xd8cuu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 43.5c8.954 0 14.597-8.342 14.597-18.216C38.597 15.08 32.736 4.5 24 4.5S9.404 15.08 9.404 25.284C9.404 35.159 15.046 43.5 24 43.5");
}

.v7o1npbrt {
  cx: 24px;
  cy: 30.622px;
  r: 7.297px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="ug7xd8cuu"/><circle class="v7o1npbrt"/><path class="dadybdglm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:egg-timer"} {...others} />);
}

export default Component;
